import Image from "next/image"

export function HomeHero(){
return (
<div
  className="hero min-h-screen "
  style={{
    backgroundImage:
      "url(/backgroundhero2.jpg)",
      backgroundSize:"cover"
      
  }}
>
  <div className="hero-overlay"></div>
  <div className="hero-content text-neutral-content text-center">
    <div className="max-w-md">
      <h1 className="mb-5 text-5xl font-bold">Welcome to GymBers</h1>
      <p className="mb-5">
        The only Gym where you can really be connected with your trainers all the time.
      </p>
      <button className="btn btn-accent">See Plans</button>
    </div>
  </div>
</div>
)
}