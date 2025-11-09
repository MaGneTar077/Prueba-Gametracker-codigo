import React, { useState } from "react";
import API from "../api";

export default function GameForm({ onAdded }) {
    const [title, setTitle] = useState("");
    const [platform, setPlatform] = useState("");
    const [coverUrl, setCoverUrl] = useState("");


    const submit = async (e) => {
        e.preventDefault();
        const res = await API.post('/games', { title, platform, coverUrl });
        setTitle(''); setPlatform(''); setCoverUrl('');
        onAdded(res.data);
    }


    return (
        <form className="card" onSubmit={submit}>
            <div className="form-row">
                <input className="input" value={title} onChange={e => setTitle(e.target.value)} placeholder="Título" required />
            </div>
            <div className="form-row">
                <input className="input" value={platform} onChange={e => setPlatform(e.target.value)} placeholder="Plataforma" />
            </div>
            <div className="form-row">
                <input className="input" value={coverUrl} onChange={e => setCoverUrl(e.target.value)} placeholder="URL de portada (opcional)" />
            </div>
            <button className="btn" type="submit">Agregar juego</button>
        </form>
    );
}


