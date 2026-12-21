<?php
/** @var string $title */
/** @var string $lang */
/** @var string $moveDefaultFrom */
/** @var \WEEEOpen\Tarallo\User $user */
/** @var string $currentPage|null */
/** @var bool $tooltips */
/** @var bool $container */
/** @var bool $bootstrapTable */
$currentPage = $currentPage ?? '';
$moveDefaultFrom = $moveDefaultFrom ?? null;
$tooltips = $tooltips ?? false;
?>
<!doctype html>
<html lang="<?= /* $lang */ 'en-US' ?>">
<head>
	<meta charset="utf-8">
	<meta http-equiv="x-ua-compatible" content="ie=edge">
	<meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no">
	<link rel="shortcut icon" type="image/png" href="/static/favicon.png"/>
	<link rel="stylesheet" href="/static/bootstrap.custom.min.css">
	<link rel="stylesheet" href="/static/main.css">
	<link rel="stylesheet" href="https://unpkg.com/bootstrap-table@1.18.3/dist/bootstrap-table.min.css">
	<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@yaireo/tagify/dist/tagify.css" type="text/css" />
	<script src="/static/util.js"></script>
	<script src="https://cdn.jsdelivr.net/npm/jquery@3.4.1/dist/jquery.min.js"></script>
	<script src="https://unpkg.com/@popperjs/core@2"></script>
	<script src="https://unpkg.com/tippy.js@6"></script>
	<script src="https://cdn.jsdelivr.net/npm/bootstrap@4/dist/js/bootstrap.min.js"></script>
	<script src="https://cdn.jsdelivr.net/gh/google/code-prettify@master/loader/run_prettify.js"></script>
	<script src="https://unpkg.com/bootstrap-table@1.18.3/dist/bootstrap-table.min.js"></script>
	<script src="https://cdn.jsdelivr.net/gh/xcash/bootstrap-autocomplete@v2.3.7/dist/latest/bootstrap-autocomplete.min.js"></script>
	<script src="https://cdnjs.cloudflare.com/ajax/libs/sweetalert/2.1.2/sweetalert.min.js" integrity="sha512-AA1Bzp5Q0K1KanKKmvN/4d3IRKVlv9PYgwFPvm32nPO6QS8yH1HO7LbgB1pgiOxPtfeg5zEn2ba64MUcqJx6CA==" crossorigin="anonymous" referrerpolicy="no-referrer"></script>
	<script src="https://cdn.jsdelivr.net/npm/@yaireo/tagify"></script>
	<script src="https://cdn.jsdelivr.net/npm/@yaireo/tagify/dist/tagify.polyfills.min.js"></script>

	<?php if (defined('TARALLO_DEVELOPMENT_ENVIRONMENT') && TARALLO_DEVELOPMENT_ENVIRONMENT && (!defined('TARALLO_DEVELOPMENT_DISABLE_COLORS'))) : ?>
	<style>
		.thead-dark th, .navbar-dark {
			background-color: darkorange !important;
		}
	</style>
	<?php endif; ?>
	<title><?=$this->e($title)?> - T.A.R.A.L.L.O.</title>
</head>
<body>

<nav class="navbar navbar-dark bg-dark">
	<a href="/" class="navbar-brand" title="Tuttofare Assistente il Riuso di Aggeggi Logori e Localmente Opprimenti">T.A.R.A.L.L.O.</a>

	<?php if (defined('TARALLO_DEVELOPMENT_ENVIRONMENT') && TARALLO_DEVELOPMENT_ENVIRONMENT) : ?>
		<small class="navbar-text">Development version, this is running locally on your machine</small>
	<?php endif ?>
	<?php if ($user !== null) : ?>
	<div class="ml-auto">
		<span class="mr-2 navbar-text">Logged in as <?= $this->e($user->cn) ?> (<?= $this->e($user->uid) ?>)</span>
		<a class="btn btn-danger btn-sm" href="https://github.com/WEEE-Open/tarallo/issues/new" target="_blank" rel="noopener noreferrer" title="Add an issue on GitHub">Open Issue</a>
		<a class="btn btn-outline-secondary btn-sm" href="/logout">Logout</a>
	</div>
	<?php endif ?>
</nav>

<?php if (isset($user)) {
	echo $this->fetch('menu', ['moveDefaultFrom' => $moveDefaultFrom, 'currentPage' => $currentPage, 'activeDonations' => array()]);
} ?>

<section class="container <?= isset($container) && $container ? '' : 'p-0'?>">
	<?=$this->section('content')?>
</section>
<?php if (isset($bootstrapTable) && $bootstrapTable) : ?>
<script>$(document.getElementsByTagName("table")).bootstrapTable({classes: 'table'});</script>
<?php endif; ?>
<?php if ($tooltips) :
	?><script>tippy('[data-tippy-content]')</script><?php
endif; ?>

<?php if (isset($user)) : ?>
	<script src="/static/menu.js"></script>
<?php endif ?>

</body>
</html>
