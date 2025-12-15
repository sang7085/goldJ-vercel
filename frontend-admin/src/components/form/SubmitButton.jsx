import formStyles from "./form.module.css";
export default function SubmitButton({ text, className, icon, onClick }) {
    return (
      <button type="submit" className={`${formStyles[className]}`} onClick={onClick}>
        <p>{text}</p>
        {icon && (
          <p>
            <img src={icon} alt={text} />
          </p>
        )}
      </button>
    );
  } 