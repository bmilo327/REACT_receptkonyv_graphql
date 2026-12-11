<?php

namespace App\Http\Controllers;

use App\Models\Receptek;
use App\Http\Requests\StoreReceptekRequest;
use App\Http\Requests\UpdateReceptekRequest;

class ReceptekController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return Receptek::all();
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreReceptekRequest $request)
    {
        $recept = Receptek::create($request->validated());
        return response()->json($recept, 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(Receptek $receptek)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Receptek $receptek)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateReceptekRequest $request, Receptek $receptek)
    {
        //
    }

    public function szures(int $kat_id)
    {
        return Receptek::with('kategoria')
            ->where('kat_id', $kat_id)
            ->get();
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Receptek $receptek)
    {
        Receptek::find($receptek)->delete();
    }
}
