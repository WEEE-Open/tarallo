(function () {
	"use strict";

	let quickMoveButton = document.getElementById('quickmovebutton');
	let quickMove = document.getElementById('quickmove');
	let nav = document.getElementById('menu');
	let quickMoveCode = document.getElementById('quickmovecode');
	let quickMoveLocation = document.getElementById('quickmovelocation');
	let quickMoveDo = quickMove.getElementsByClassName('do')[0];
	let quickMoveSwap = quickMove.getElementsByClassName('swap')[0];

	let timeOutSeconds = 10000;
	let slowTimer = null;
	let cancelProcess = false;

	const alerts = {
		ok: quickMove.querySelector('.alert.alert-success'),
		warning: quickMove.querySelector('.alert.alert-warning'),
		error: quickMove.querySelector('.alert.alert-danger'),
	};

	function hideAlerts() {
		for (let alert of quickMove.getElementsByClassName('alert')) alert.classList.add('d-none');
	}

	function showAlert(type, content, undo = null) {
		hideAlerts();
		const target = alerts[type];
		
		if(typeof content === "string") target.textContent = content;
		else target.replaceChildren(content, " ", undo);
		
		target.classList.remove('d-none');
	}
	
	function successMessage(json) {
		let okText = document.createElement("span");
		let destination = createItemLink(json.to);
		let item = createItemLink(json.code);
		// Moved ... from ... to
		if (json.moved) {
			okText.append("Moved \"", item);
			if (json.from !== null) okText.append("\" from ", createItemLink(json.from));
			okText.append(" to ");
		} else {
			okText.append(destination, `\"${json.code}\" is already in `);
		}
		// Destination
		okText.append(destination);
		if (typeof json.actual !== 'undefined') okText.append(" (", createItemLink(json.actual), ")");
		
		return okText;
	}

	function createUndoButton(json)
	{
		const undo = document.createElement("button");
		undo.textContent = "Undo";
			undo.classList.add('btn', 'btn-primary')
			undo.style.padding = "0.2em 0.4em";
			undo.style.margin = "-0.4em";
			undo.addEventListener('click', async(e) => {
				e.preventDefault();
				e.stopPropagation();

				let code = json['code'];
				let parent = json['from'];

				waitingPopUp();
				
				return await moveInternal(code, parent, false, false, true);
			});
		
		return undo;
	}

	function createItemLink(code) {
		const link = document.createElement('a');
		link.textContent = code;
		link.href = '/item/' + encodeURIComponent(code);
		return link;
	}

	for (let el of document.querySelectorAll('.itembuttons .move')) {
		el.addEventListener('click', moveButtonInItemListener);
	}

	for (let el of document.querySelectorAll('.features.collapse')) {
		$(el).on('show.bs.collapse', toggleSummary);
		$(el).on('hidden.bs.collapse', toggleSummary);
	}

	function focusQuickMove()
	{
		let len = quickMoveCode.value.length;
		if (len <= 0) {
			quickMoveCode.focus();
		} else {
			quickMoveLocation.focus();
			len = quickMoveLocation.value.length;
			if (len > 0) {
				quickMoveLocation.setSelectionRange(len, len);
			}
		}
	}

	quickMoveButton.addEventListener('click', ev => {
		if (quickMoveButton.classList.contains("active")) {
			quickMoveButton.classList.remove("active");
			$(quickMove).collapse('hide');
			nav.classList.remove("mb-0");
		} else {
			quickMoveButton.classList.add("active");
			$(quickMove).collapse('show');
			nav.classList.add("mb-0");

			focusQuickMove();
		}
	});

	quickMoveSwap.addEventListener('click', function (e) {
		e.preventDefault();
		e.stopPropagation();
		let temp = quickMoveCode.value;
		quickMoveCode.value = quickMoveLocation.value;
		quickMoveLocation.value = temp;
	});

	async function moveInternal(code, parent, deleteFlag, lostFlag, moveAcrossTrees = false)
	{
		hideAlerts();

		if(deleteFlag || lostFlag) waitingPopUp();
		
		// items in the url is for both active items and lost items
		let items = deleteFlag ? "deleted" : "items";
		try {
			let response = await fetch(`/v2/${items}/` + encodeURIComponent(code) + '/parent' + (moveAcrossTrees ? '?moveAcrossTrees=true' : ''), {
				headers: {
					'Accept': 'application/json',
					'Content-Type': 'application/json'
				},
				method: 'PUT',
				body: JSON.stringify(parent)
			});

			if(!cancelProcess) {
				let json;
				try {
					json = await response.json();
				} catch (e) {
					console.error(response);
					showAlert('error', 'Invalid server response');
					return false;
				}

				if (response.ok) {
					let undo = (!json['moved']|| deleteFlag || lostFlag) ? '' : createUndoButton(json);
					showAlert('ok', successMessage(json), undo);
					if (deleteFlag || lostFlag) {
						swal({
							icon: "success",
							title: "Success",
							text: "You will be redirected shortly",
							button: false
						});
						setTimeout(() => {
							location.reload();
						}, 2000);
					}
					else swal.close();

					clearWaitingPopUp();

					return true;
				}

				let errorText;
				//form.classList.add('was-validated');
				if (response.status === 404 && 'item' in json) {
					errorText = `Destination \"${parent}\" doesn't exist`;
					quickMoveLocation.setCustomValidity(errorText);
					showAlert('warning', errorText);
				} else if (response.status === 401) {
					showAlert('warning', 'Session expired or logged out. Open another tab, log in and try again.');
				} else if (response.status === 400 && json.exception === 'WEEEOpen\\Tarallo\\ItemNestingException' && 'item' in json && 'other_item' in json) {
					if ('message' in json) {
						errorText = `Cannot place \"${json.item}\" inside \"${json.other_item}\": ${json.message}`;
					} else {
						errorText = `Cannot place \"${json.item}\" inside \"${json.other_item}\"`;
					}
					showAlert('warning', errorText);
				} else if (response.status === 403) {
					showAlert('warning', `Destination \"${parent}\" doesn't exist`);
				}

				swal.close();
			}
		} catch (e) {
			clearWaitingPopUp();
			slowConnectionError();
		}

		clearWaitingPopUp();

		return false;
	}

	quickMoveDo.addEventListener('click', async(e) => {
		e.preventDefault();
		e.stopPropagation();

		let form = quickMove.querySelector('form');
		//form.classList.remove('was-validated');
		quickMoveCode.setCustomValidity('');
		quickMoveLocation.setCustomValidity('');

		// Checks that inputs are not empty
		if (!form.checkValidity()) {
			//form.classList.add('was-validated');
			return false;
		}

		let code = quickMoveCode.value;
		let parent = quickMoveLocation.value;
		let deleteFlag = false;
		let lostFlag = false;

		waitingPopUp();

		try{
			const response = await fetch('/v2/items/' + encodeURIComponent(code));
			if (!cancelProcess) {
				if (response.status === 410) {
					deleteFlag = true;
				} else if(response.status === 200) {
					let lostData = await response.json();
					lostFlag = lostData['lost_at'] !== undefined;
				} else {
					showAlert('warning', `Item \"${code}\" doesn't exist`);
					swal.close();
					clearWaitingPopUp();
					return false;
				}

				clearWaitingPopUp();

				if (deleteFlag || lostFlag) {
					let title = deleteFlag ? "Restore?" : "Found it?";
					let text = deleteFlag ? "Restore" : "Found it";
					return swal({
						title: `${title}`,
						icon: "info",
						buttons: {
							cancel: {
								text: "Cancel",
								visible: true,

							},
							confirm: {
								text: `${text}`,
								closeModal: false,
							}
						}
					}).then(async(value) => {
						if (value == null || value == "") {
							swal.close();
						} else {
							if (!(await moveInternal(code, parent, deleteFlag, lostFlag, true)) && !cancelProcess) {
								swal({
									icon: "error",
									title: "Failed"
								});
							}
						}
					})}
			}
		} catch(e) {
			clearWaitingPopUp();
			slowConnectionError();
		}

		if (!cancelProcess) return moveInternal(code, parent, deleteFlag, lostFlag);
	});

	quickMove.addEventListener('keydown', function (e) {
		if (e.key === "Enter") {
			e.preventDefault();
			quickMoveDo.click();
		} else if (e.altKey && e.ctrlKey && (e.key === 's' || e.key === 'S')) {
			e.preventDefault();
			quickMoveSwap.click();
		}
	});

	function moveButtonInItemListener(e)
	{
		e.preventDefault();
		e.stopPropagation();

		let button = document.getElementById('quickmovebutton');
		let bar = document.getElementById('quickmove');

		$(bar).collapse('show');
		button.classList.add('active');
		button.setAttribute('aria-expanded', 'true');

		quickMoveCode.value = e.target.dataset.code;

		focusQuickMove();
	}

	function toggleSummary(e)
	{
		let summary = e.target.parentElement.querySelector('.summary');
		summary.classList.toggle('open');
	}

	function waitingPopUp() {
		cancelProcess = false;

		const spinner = document.createElement('div');
		spinner.className = 'spinner-border text-primary my-2';
		spinner.setAttribute('role', 'status');

		swal({
			title: 'Processing...',
			icon: 'info',
			content: spinner,
			closeOnClickOutside: false,
			closeOnEsc: false,
			button: false
		});

		clearTimeout(slowTimer);
		slowTimer = setTimeout(() => {
			cancelProcess = true;
			slowConnectionError();
		}, timeOutSeconds);
	}

	function clearWaitingPopUp() {
		clearTimeout(slowTimer);
		slowTimer = null;
	}

	function slowConnectionError() {
		cancelProcess = true;
		
		const wrapper = document.createElement('div');

		const icon = document.createElement('i');
		icon.className = 'bi bi-exclamation-triangle fs-1 text-warning my-2';

		const text = document.createElement('div');
		text.style.fontSize = '1.5rem';
		text.textContent = 'Please try again!';

		wrapper.append(icon, text);

		swal({
			title: 'Something went wrong',
			icon: 'warning',
			content: wrapper,
			button: "Ok"
		});
	}
}());