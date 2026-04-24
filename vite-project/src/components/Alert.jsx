function Alert ({ type, variant, title, message }) {
    return (
        <div className={`alert ${variant} ${type}`}>
            <div className="icon">
                {type === "success" && "✅"}
                {type === "error" && "❌"}
                {type === "warning" && "⚠️"}
                {type === "info" && "ℹ️"}
            </div>

            <div className="content">
                <h4>{title}</h4>
                <p>{message}</p>
            </div>

            <span className="close">❌</span>

        </div> 
    );
}

export default Alert;