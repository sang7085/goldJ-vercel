import formStyles from "./form.module.css";
export default function CancelButton({ text, className, icon, onClick }) {
  return (
    <button type="button" className={`${formStyles.cancel}`} onClick={onClick}>
      <p>{text}</p>
      {icon && <p>{text}</p>}
    </button>
  );
}
