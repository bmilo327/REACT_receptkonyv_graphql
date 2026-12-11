import { useState } from "react";
import { postRecept } from "../services/ReceptService";
import { useReceptContext } from "../contexts/ReceptekContext";

export function UjRecept() {
    const { receptekLista, setReceptekLista, kategoriakLista } = useReceptContext()

    const [nev, setNev] = useState("")
    const [katId, setKatId] = useState(0)
    const [leiras, setLeiras] = useState("")
    const [kep, setKep] = useState("")
    const [uzenet, setUzenet] = useState<string | null>(null)

    function kuldes(e: React.FormEvent) {
        e.preventDefault()
        if (katId === 0) {
            setUzenet("Válassz kategóriát!")
            return
        }
        postRecept({ nev, kat_id: katId, leiras, kep_eleresi_ut: kep })
            .then((ujRecept) => {
                setReceptekLista([...receptekLista, ujRecept])
                setUzenet("Sikeres mentés!")
            })
            .catch(() => {
                setUzenet("Hiba a mentés során!")
            })
    }

    return (
        <form onSubmit={kuldes}>
            <input value={nev} onChange={e => setNev(e.target.value)} placeholder="Név" />

            <select value={katId} onChange={e => setKatId(Number(e.target.value))}>
                <option value={0}>Kategória</option>
                {kategoriakLista.map(k => (
                    <option key={k.id} value={k.id}>{k.nev}</option>
                ))}
            </select>

            <input value={leiras} onChange={e => setLeiras(e.target.value)} placeholder="Leírás" />
            <input value={kep} onChange={e => setKep(e.target.value)} placeholder="Kép" />
            <button type="submit">Mentés</button>
            {uzenet && <p>{uzenet}</p>}
        </form>
    )
}