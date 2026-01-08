import React from "react";
import { Link, useNavigate } from "react-router-dom"

const LandingPage = () => {
  const routeTo = useNavigate();
  return (
    <div className="landingPageContainer">
      <nav>
        <div className="navHeader">
          <h2>Apna Video Call</h2>
        </div>
        <div className="navlist">
          <p
            onClick={() => {
              routeTo("/djkskss75848hhdjd");
            }}
          >
            Join as Guest
          </p>
          <p
            onClick={() => {
              routeTo("/auth");
            }}
          >
            Register
          </p>
          <div role="button">
            <p
              onClick={() => {
                routeTo("/auth");
              }}
            >
              Login
            </p>
          </div>
        </div>
      </nav>
      <div className="landingMainContainer">
        <div>
          <h1>
            <span style={{ color: "#FF9839" }}>Connect</span> with your loved
            ones
          </h1>
          <p>cover a distance by apna video call</p>
          <div role="button">
            <Link to={"/auncdsksks8949393933th"}>Join as Guest</Link>
          </div>
        </div>
        <div>
          <img src="/mobile.png" alt="" />
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
