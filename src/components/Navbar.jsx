import React from "react";
import styled from "styled-components";

const Navbar = () => {
  return (
    <Wrapper>
      <div className="welcome">Welcome, to Thapa Education Hub</div>
      <h1>Admin Table</h1>

      <section>
        <div className="tagline">
          aaaaaaaaaaaaaaaaaaaa One Destination for complete Web Development
        </div>

        <nav>
          x
          <ul className="menuItems">
            <li>
              <a href="/" data-item="Home">
                Home
              </a>
            </li>
            <li>
              <a href="/" data-item="About">
                About
              </a>
            </li>
            <li>
              <a href="/" data-item="Projects">
                Projects
              </a>
            </li>
            <li>
              <a href="/" data-item="Code">
                Code
              </a>
            </li>
            <li>
              <a href="/" data-item="Contact">
                Contact
              </a>
            </li>
          </ul>
        </nav>
      </section>
    </Wrapper>
  );
};

const Wrapper = styled.section`
  text-align: center;
  padding: 2rem;

  .welcome {
    font-size: 1.2rem;
    color: #444;
  }

  h1 {
    margin: 1rem 0;
    font-size: 2.5rem;
  }

  .tagline {
    margin-bottom: 1rem;
    font-size: 1rem;
    color: #666;
  }

  nav {
    margin: 2rem 0;
    background: #f9f9f9;
    padding: 1rem 0;
    align-items: center;
  }

  nav .menuItems {
    list-style: none;
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    padding: 0;
  }

  nav .menuItems li {
    margin: 1rem 2rem;
  }

  nav .menuItems li a {
    text-decoration: none;
    color: #8f8f8f;
    font-size: 24px;
    font-weight: 400;
    transition: all 0.5s ease-in-out;
    position: relative;
    text-transform: uppercase;
  }

  nav .menuItems li a::before {
    content: attr(data-item);
    transition: 0.5s;
    color: #8254ff;
    position: absolute;
    top: 0;
    left: 0;
    width: 0;
    overflow: hidden;
    white-space: nowrap;
  }

  nav .menuItems li a:hover::before {
    width: 100%;
  }

  @media screen and (max-width: 998px) {
    nav .menuItems li {
      margin: 0.6rem 2rem;
    }

    nav .menuItems li a {
      font-size: 18px;
    }
  }
`;

export default Navbar;
