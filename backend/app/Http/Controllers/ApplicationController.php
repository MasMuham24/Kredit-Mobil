<?php

namespace App\Http\Controllers;

use App\Models\InstallmentApplySociety;
use App\Models\InstallmentApplyStatus;
use App\Models\Validation;
use App\Models\AvailableMonth;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ApplicationController extends Controller
{
    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'instalment_id' => 'required',
            'months'        => 'required',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'message' => 'Invalid field',
                'errors'  => $validator->errors()
            ], 401);
        }

        $user = $request->user();

        $v = Validation::where('society_id', $user->id)
            ->where('status', 'accepted')
            ->first();

        if (!$v) {
            return response()->json([
                'message' => 'Your data validator must be accepted by validator before'
            ], 401);
        }

        $alreadyApplied = InstallmentApplyStatus::where('society_id', $user->id)->exists();
        if ($alreadyApplied) {
            return response()->json([
                'message' => 'Application for a instalment can only be once'
            ], 401);
        }

        $availableMonth = AvailableMonth::where('installment_id', $request->instalment_id)
            ->where('month', $request->months)
            ->first();

        if (!$availableMonth) {
            return response()->json([
                'message' => 'Invalid field',
                'errors'  => ['months' => ['The months field is invalid.']]
            ], 401);
        }

        try {
            $society = InstallmentApplySociety::create([
                'society_id'         => $user->id,
                'installment_id'     => $request->instalment_id,
                'available_month_id' => $availableMonth->id,
                'date'               => date('Y-m-d'),
                'notes'              => $request->notes,
            ]);

            InstallmentApplyStatus::create([
                'society_id'                     => $user->id,
                'installment_id'                 => $request->instalment_id,
                'available_month_id'             => $availableMonth->id,
                'installment_apply_societies_id' => $society->id,
                'date'                           => date('Y-m-d'),
                'status'                         => 'pending'
            ]);

            return response()->json([
                'message' => 'Applying for Instalment successful'
            ], 200);

        } catch (\Exception $e) {
            return response()->json([
                'message'      => 'Internal Server Error',
                'error_detail' => $e->getMessage()
            ], 500);
        }
    }

    public function index(Request $request)
    {
        $user = $request->user();

        $applications = InstallmentApplySociety::with([
                'installment.brand',
                'availableMonth',
                'status'
            ])
            ->where('society_id', $user->id)
            ->get();

        $result = $applications->map(function ($app) {
            return [
                'id'          => $app->installment->id,
                'car'         => $app->installment->cars,
                'brand'       => $app->installment->brand->brand,
                'price'       => (string) $app->installment->price,
                'description' => $app->installment->description,
                'applications' => [[
                    'month'        => (string) $app->availableMonth->month,
                    'nominal'      => (string) $app->availableMonth->nominal,
                    'apply_status' => $app->status->status ?? 'pending',
                    'notes'        => $app->notes,
                ]]
            ];
        });

        return response()->json(['instalments' => $result], 200);
    }
}
