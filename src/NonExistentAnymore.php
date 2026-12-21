<?php

namespace WEEEOpen\Tarallo;

use Throwable;

class NonExistentAnymore extends \RuntimeException
{
	use ExceptionWithItem;

	public $status = 410;

	public function __construct(?string $item = null, $message = null, $code = 0, Throwable $previous = null)
	{
		if ($item === null) {
			parent::__construct($message ?? 'Gone', $code, $previous);
		} else {
			parent::__construct($message ?? "Item $item does not exist anymore", $code, $previous);
			$this->item = $item;
		}
	}
}
