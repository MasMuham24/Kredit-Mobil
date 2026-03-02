<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class InstallmentApplyStatus extends Model  // ← sesuaikan dengan nama file
{
    protected $table = 'installment_apply_status';
    public $timestamps = false;
    protected $guarded = [];
}
