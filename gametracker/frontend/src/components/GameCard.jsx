import React from "react";
import { Link } from "react-router-dom";

export default function GameCard({ game, onDelete, onToggleCompleted }) {
    return (
        <div className={`card ${game.completed ? 'completed' : ''}`}>
            <div className="card-content">
                <div className="cover-wrapper">
                    <img 
                        className="game-cover" 
                        src={game.coverUrl || "https://via.placeholder.com/640x360?text=Sin+Imagen"} 
                        alt={game.title}
                        onError={(e) => {
                            e.target.src = "https://via.placeholder.com/640x360?text=Error+de+Imagen";
                        }}
                    />
                </div>
                <div className="game-title">{game.title}</div>
                <div className="small">{game.platform}</div>
            </div>
            <div className="card-actions">
                <button 
                    className={`btn ${game.completed ? 'btn-completed' : 'btn-secondary'}`} 
                    onClick={() => onToggleCompleted(game)}
                    title={game.completed ? "Marcar como no completado" : "Marcar como completado"}
                >
                    {game.completed ? '✓ Completado' : 'Marcar completado'}
                </button>
                <Link to={`/reviews/${game._id}`} className="btn">Reseñas</Link>
                <button className="btn" onClick={() => onDelete(game._id)}>Eliminar</button>

            </div>
        </div>
    );
}
