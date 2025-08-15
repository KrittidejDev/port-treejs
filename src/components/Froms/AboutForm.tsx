type PropsType = {
  onSubmit: () => void;
};

const AboutForm = ({ onSubmit }: PropsType) => {
  return (
    <form
      action={onSubmit}
      className="md:col-span-7 col-span-12 row-span-5"
    ></form>
  );
};

export default AboutForm;
