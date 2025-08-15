import { Canvas } from "@react-three/fiber";
import GradientSpheres from "../../components/GradientSpheres";
import TitleHeader from "../../components/TitleHeader";
import { MacBookAir } from "../../components/Models/MacBookAir.jsx";
import { Environment, OrbitControls } from "@react-three/drei";

const About = () => {
  return (
    <section
      id="about"
      className="flex-center relative md:p-0 px-5 border border-red-500"
    >
      <GradientSpheres
        sphere1Class={"about-gradient-sphere about-sphere-1"}
        sphere2Class={"about-gradient-sphere about-sphere-2"}
      />
      <div className="container w-full h-full md:my-40 my-20 relative z-10">
        <TitleHeader
          title={"About Me"}
          text={"Passionate Creator, Lifelong Learner"}
          number={"01"}
        />
        <div className="md:mt-20 mt-10">
          <div className="grid grid-cols-12 md:grid-rows-12 gap-5">
            <div className="md:col-span-7 col-span-12 row-span-5">
              <div className="bg-black-300 rounded-2xl p-7 w-full h-full">
                <div>
                  <img
                    className="md:w-32 w-16 flower"
                    src="/images/flower.svg"
                    alt="flower"
                  />
                </div>
                <div className="mt-5">
                  <h1 className="text-blue-50 md:text-5xl text-3xl">
                    Krittidej JangAiem
                  </h1>
                  <p className="md:text-2xl mt-2">
                    I am a Thailand-based fullstack developer with a strong
                    focus on frontend experience. I build modern, scalable web
                    applications and enjoy turning complex problems into
                    elegant, user-friendly solutions. My work spans across
                    various industries and project scales.
                  </p>
                </div>
              </div>
            </div>
            {/* 3D  */}
            <div className="md:col-span-5 col-span-12 row-span-5 relative">
              <div className="gradient-title font-semibold md:text-2xl text-xs uppercase absolute right-0">
                3D model
              </div>
              <div className=" w-full md:h-full h-60 hover:cursor-grab rounded-2xl ">
                <div className="w-full h-full">
                  <Canvas camera={{ position: [0, 1.5, 12], fov: 35 }} shadows>
                    {/* ไฟหลัก (Key Light) */}
                    <directionalLight
                      position={[5, 5, 5]}
                      intensity={1.2}
                      castShadow
                      shadow-mapSize-width={1024}
                      shadow-mapSize-height={1024}
                    />
                    {/* ไฟเติม (Fill Light) */}
                    <directionalLight position={[-5, 2, 2]} intensity={0.5} />
                    {/* ไฟหลัง (Back Light) */}
                    <directionalLight position={[0, 5, -5]} intensity={0.8} />
                    {/* Ambient light ให้อ่อนลง */}
                    <ambientLight intensity={0.3} />
                    {/* สภาพแวดล้อม HDRI (แสงสะท้อนสวยขึ้น) */}
                    <Environment preset="city" />
                    {/* ควบคุมกล้อง */}
                    <OrbitControls enableZoom={false} />
                    {/* โมเดล */}
                    {/* <Laptop
                      scale={1.3}
                      position={[0, -1, 1.5]}
                      rotation={[0.5, -0.5, 0]}
                    /> */}
                    <MacBookAir
                      scale={1}
                      position={[0, -1, 0]}
                      rotation={[0, 4, -0.3]}
                    />
                  </Canvas>
                </div>
              </div>
            </div>
            {/* card */}
            <div className="md:col-span-6 col-span-12 row-span-3 ">
              <div className="bg-black-300 rounded-2xl p-7 w-full h-full">
                <div className="flex flex-col h-full justify-center gap-2">
                  <h1 className="gradient-title md:text-3xl text-2xl">
                    Web Design & Dev
                  </h1>
                  <p className="md:text-2xl max-w-96">
                    Cleanly Designed, Conversion-focused, and build for easy
                    updates.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
