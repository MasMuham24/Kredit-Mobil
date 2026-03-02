<?php

namespace App\Http\Controllers;

use App\Models\Validation;
use Illuminate\Http\Request;

class ValidationController extends Controller
{
    public function store(Request $request)
    {
        $request->validate([
            'job' => 'required',
            'job_description' => 'required',
            'income' => 'required',
            'reason_accepted' => 'nullable',
        ]);

        try {
            $user = $request->user();

            if (Validation::where('society_id', $user->id)->exists()) {
                return response()->json(['message' => 'Validation already requested'], 422);
            }

            Validation::create([
                'society_id' => $user->id,
                'job' => $request->job,
                'job_description' => $request->job_description,
                'income' => $request->income,
                'reason_accepted' => $request->reason_accepted,
                'status' => 'pending',
            ]);

            return response()->json([
                'message' => 'Request data validation sent successful',
            ], 200);

        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Internal Server Error',
                'debug' => $e->getMessage(),
            ], 500);
        }
    }

    public function index(Request $request)
    {
        $v = Validation::with('validator')
            ->where('society_id', $request->user()->id)
            ->first();

        if (! $v) {
            return response()->json(['validation' => null], 200);
        }

        return response()->json([
            'validation' => [
                'id' => $v->id,
                'status' => $v->status,
                'job' => $v->job,
                'job_description' => $v->job_description,
                'income' => $v->income,
                'reason_accepted' => $v->reason_accepted,
                'validator_notes' => $v->validator_notes,
                'validator' => $v->validator ? [
                    'id' => $v->validator->id,
                    'name' => $v->validator->name,
                    'role' => $v->validator->role,
                ] : null,
            ],
        ], 200);
    }
}
