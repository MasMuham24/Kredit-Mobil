<?php

namespace App\Models;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Laravel\Sanctum\HasApiTokens;

class Society extends Authenticatable
{
    use HasApiTokens;

    protected $table = 'societies';

    public $timestamps = false;

    protected $hidden = ['password'];

    protected $fillable = ['id_card_number', 'password', 'name', 'born_date', 'gender', 'address', 'regional_id'];
    public function regional()
    {
        return $this->belongsTo(Regional::class, 'regional_id');
    }
}
