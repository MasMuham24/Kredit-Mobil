<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\Society;
use Illuminate\Http\Request;

class AuthController extends Controller
{
    public function login(Request $request)
    {
        $fields = $request->validate([
            'id_card_number' => 'required',
            'password' => 'required',
        ]);

        $society = Society::with('regional')
            ->where('id_card_number', $fields['id_card_number'])
            ->where('password', $fields['password'])
            ->first();
        if (! $society) {
            return response()->json([
                'message' => 'ID Card Number or Password incorrect',
            ], 401);
        }

        $token = $society->createToken('auth_token')->plainTextToken;

        return response()->json([
            'name' => $society->name,
            'born_date' => $society->born_date,
            'gender' => $society->gender,
            'address' => $society->address,
            'token' => $token,
            'regional' => $society->regional,
        ], 200);
    }

    public function logout(Request $request)
    {
        if ($request->user()) {
            $request->user()->tokens()->delete();

            return response()->json([
                'message' => 'Logout success',
            ], 200);
        }

        return response()->json([
            'message' => 'Invalid token',
        ], 401);
    }
}
