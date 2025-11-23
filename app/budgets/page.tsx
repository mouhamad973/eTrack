"use client"

import { useEffect, useState } from "react"
import Wrapper from "../components/Wrapper"
import { useUser } from "@clerk/nextjs"
const page = () => {

    const { user } = useUser()
    const [budgetName, setBudgetName] = useState<string>("")
    const [budgetAmount, setBudgetAmount] = useState<string>("")
    return (
        <Wrapper>
            <button className="btn" onClick={() => (document.getElementById('my_modal_3') as HTMLDialogElement).showModal()}>Nouveau Budget</button>
            <dialog id="my_modal_3" className="modal">
                <div className="modal-box">
                    <form method="dialog">
                        <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">✕</button>
                    </form>

                    <h3 className="font-bold text-lg">Création d'un bugets</h3>
                    <p className="py-4">Permet de controler ces dépenses</p>

                    <div className="f-full flex flex-col">
                        <input type="text" value={budgetName} placeholder="Nom du budget" onChange={(e) => setBudgetName(e.target.value)} className="input input-bordered mb-3 " required />
                        <input type="text" value={budgetAmount} placeholder="Montant du budget" onChange={(e) => setBudgetAmount(e.target.value)} className="input input-bordered mb-3 " required />
                        <button className="btn">
                            Ajouter Buget
                        </button>

                    </div>
                </div>
            </dialog>
        </Wrapper>
    )
}

export default page
