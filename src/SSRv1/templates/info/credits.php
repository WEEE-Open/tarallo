<?php

/** @var string $commit|null */

$this->layout('main', ['title' => 'Credits', 'currentPage' => 'info credits', 'tooltips' => true]);

?>

<div class="row">
	<h1>T.A.R.A.L.L.O</h1>
	<h3 class="col-12">Tuttofare Assistente il Riuso di Aggeggi Logori e Localmente Opprimenti</h2>
	<h4 class="col-12">(aka L'inventario Opportuno)</h4>
	<div class="col-12" style="margin-bottom: 15px"><b>Current commit:</b> <?=$commit ?? "<i>unknown</i>"?></div>
	<div class="col-12" style="margin-bottom: 15px"><b>Current PHP version:</b> <?=phpversion() ?? "<i>unknown</i>"?></div>
	<div class="col-12" style="margin-bottom: 15px"><b>Github page:</b>
	<a href="https://github.com/WEEE-Open/tarallo" target="_blank" rel="noopener noreferrer">https://github.com/WEEE-Open/tarallo</a>
	</div>
	<div class="col-12" style="margin-bottom: 15px"><b>Any Issues:</b>
	<a class="btn btn-danger my-2 my-sm-0 d-inline-flex align-items-center" href="https://www.youtube.com/watch?v=dQw4w9WgXcQ&list=RDdQw4w9WgXcQ&start_radio=1" target="_blank" rel="noopener noreferrer" title="Open an issue on GitHub"><svg width="30" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
	<path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.65 7.65 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8"/>
	</svg></a>
	</div>
	<div class="col-12" style="margin-top: 10px">
		<img src="/static/logo.png" alt="WEEEOPEN logo" height="300" width="300">
		<img src="/static/tarallo.png" alt="Divino Grante Tarallo Volante" title="Il Grande Tarallo Volante ti guiderà alla Luce" height="300" width="300">
	</div>
</div>