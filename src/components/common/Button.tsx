
type btn = "button" | "submit" | "reset";

type Props = {
  text: string;
  btnType: btn;
};

export const Button = ({ text, btnType }: Props) => {
  return (
    <button className="btn btn-bhc mb-4 " type={btnType}>
      {text}
    </button>
  );
};
