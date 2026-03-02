<?php

namespace App\Http\Controllers;

use App\Models\Installment;
use App\Models\InstallmentApplyPosition;
use App\Models\InstallmentApplySociety;
use App\Models\Validation;
use Illuminate\Http\Request;

class InstallmentController extends Controller
{
    public function index(Request $request)
    {
        $v = Validation::where('society_id', $request->user()->id)
            ->where('status', 'accepted')
            ->first();

        if (! $v) {
            return response()->json(['cars' => []], 200);
        }

        $cars = Installment::with(['availableMonths', 'brand'])->get();

        return response()->json([
            'cars' => $cars->map(function ($car) {
                return [
                    'id' => $car->id,
                    'car' => $car->cars,
                    'brand' => $car->brand ? $car->brand->brand : null,
                    'price' => (string) $car->price,
                    'description' => $car->description,
                    'available_month' => $car->availableMonths->map(function ($m) {
                        return [
                            'month' => $m->month,
                            'description' => $m->description,
                        ];
                    }),
                ];
            }),
        ], 200);
    }

    public function show($id)
    {
        $car = Installment::with(['availableMonths', 'brand'])->find($id);

        if (! $car) {
            return response()->json(['message' => 'Not found'], 404);
        }

        return response()->json([
            'instalment' => [
                'id' => $car->id,
                'car' => $car->cars,
                'brand' => $car->brand->brand ?? null,
                'price' => (string) $car->price,
                'description' => $car->description,
                'available_month' => $car->availableMonths->map(function ($m) {
                    return [
                        'month' => $m->month,
                        'description' => $m->description,
                    ];
                }),
            ],
        ], 200);
    }

    public function apply(Request $request, $id)
    {
        $request->validate([
        'available_month_id' => 'required',
        'notes' => 'nullable',
    ]);

    $user = $request->user();
    $v = Validation::where('society_id', $user->id)
        ->where('status', 'accepted')
        ->first();

    if (! $v) {
        return response()->json(['message' => 'Unauthorized user'], 401);
    }

    InstallmentApplySociety::create([
        'society_id' => $user->id,
        'installment_id' => $id,
        'available_month_id' => $request->available_month_id,
        'date' => date('Y-m-d'),
        'notes' => $request->notes,
        'status' => 'pending',
    ]);

    return response()->json([
        'message' => 'Register instalment cars application successful',
    ], 200);
    }
}
