import { useState, type FormEvent } from "react"
import { EMAIL, stateNames, states } from "../data/content"

export function ContactForm() {
  const [aviso, setAviso] = useState("")

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const nome = String(data.get("nome") || "").trim()
    const email = String(data.get("email") || "").trim()
    const estado = String(data.get("estado") || "")
    const produto = String(data.get("produto") || "")
    const mensagem = String(data.get("mensagem") || "").trim()

    if (estado && estado !== "AL") {
      setAviso(
        "Hoje a Costa Dourada entrega em Maragogi e região (AL). Ainda assim, pode enviar a mensagem."
      )
    } else {
      setAviso("")
    }

    const subject = encodeURIComponent(`Pedido / contato — Costa Dourada${produto ? ` (${produto})` : ""}`)
    const body = encodeURIComponent(
      [
        `Nome: ${nome || "—"}`,
        `E-mail: ${email}`,
        `Estado: ${estado || "—"}`,
        `Produto: ${produto || "—"}`,
        "",
        mensagem,
      ].join("\n")
    )
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <div className="field">
        <label htmlFor="f-nome">Nome</label>
        <input id="f-nome" name="nome" type="text" autoComplete="name" />
      </div>
      <div className="field">
        <label htmlFor="f-email">E-mail para resposta</label>
        <input id="f-email" name="email" type="email" autoComplete="email" required />
      </div>
      <div className="field">
        <label htmlFor="f-estado">Estado onde você mora</label>
        <select id="f-estado" name="estado" required aria-describedby="estado-aviso">
          <option value="">Escolha seu estado</option>
          {states.map((code) => (
            <option key={code} value={code}>
              {stateNames[code]}
            </option>
          ))}
        </select>
        <p className="form-aviso" id="estado-aviso" aria-live="polite">
          {aviso}
        </p>
      </div>
      <div className="field">
        <label htmlFor="f-produto">Produto de interesse</label>
        <select id="f-produto" name="produto">
          <option value="">Escolha um produto</option>
          <option>Garrafão 20 L</option>
          <option>Garrafa 1,5 L</option>
          <option>Garrafa 500 mL</option>
          <option>Ainda não sei</option>
        </select>
      </div>
      <div className="field">
        <label htmlFor="f-mensagem">Mensagem</label>
        <textarea id="f-mensagem" name="mensagem" rows={4} required />
      </div>
      <button className="btn btn-primary" type="submit">
        Enviar e-mail
      </button>
      <p className="form-note">Ao enviar, seu aplicativo de e-mail abre com a mensagem pronta.</p>
    </form>
  )
}
