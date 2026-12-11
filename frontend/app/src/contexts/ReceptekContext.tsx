import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { receptType } from "../types/ReceptType";
import { getReceptek } from "../services/ReceptService";
import type { kategoriaType } from "../types/kategoriaTypes";
import { getKategoriak } from "../services/KategoriaServices";

interface ReceptContextType{
    receptekLista: receptType[],
    setReceptekLista: (lista: receptType[]) => void,
    kategoriakLista: kategoriaType[],
    load:boolean,
    error:string|null;
}

const ReceptContext = createContext<ReceptContextType | undefined>(undefined);

export function ReceptProvider({children}:{children: ReactNode}){
    const [receptekLista, setReceptekLista]=useState<receptType[]>([])
    const [kategoriakLista, setKategoriakLista]=useState<kategoriaType[]>([])
    const [load, setLoad]=useState<boolean>(true)
    const [error, setError]=useState<string | null>(null)

    useEffect(()=>{
        getReceptek().then(data => {
            setReceptekLista(data),
            setError(null)
        })
        .catch(()=>{
            setError("Nem sikerült betölteni az adatokat!")
        })
        .finally(()=>{
            setLoad(false)
        })
    }, []) /* mellekhatasokat kezeli */

    useEffect(()=>{
        getKategoriak().then(data => {
            setKategoriakLista(data)
        })
        .catch(()=>{
            setError("Nem sikerült betölteni az adatokat!")
        })
    }, [])
    

    return(
        <ReceptContext.Provider value={{receptekLista, setReceptekLista, kategoriakLista, load, error}}>
            {children}
        </ReceptContext.Provider>
    )
}

export function useReceptContext() {
    const context=useContext(ReceptContext)
    if (context===undefined) {
        throw new Error("A useReceptContext csak a ReceptProvider-en belül használható");
    }
    return context
}