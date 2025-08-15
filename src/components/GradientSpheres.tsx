type PropsType = {
  sphere1Class?: string;
  sphere2Class?: string;
};

const GradientSpheres = ({ sphere1Class, sphere2Class }: PropsType) => {
  return (
    <>
      <div className={sphere1Class}></div>
      <div className={sphere2Class}></div>
    </>
  );
};

export default GradientSpheres;
