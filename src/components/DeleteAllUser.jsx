import React from "react";
import { useDispatch, useSelector } from "react-redux";
import styled from "styled-components";
import { removeAllUser } from "../store/slices/userSlices";

export const DeleteAllUser = () => {
  const dispatch = useDispatch();
  const users = useSelector((state) => state.user);

  const handleButton = () => {
    if (users.length === 0) {
      alert("User list is empty");
      return;
    }

    dispatch(removeAllUser());
  };

  return (
    <Wrapper>
      <DeleteBtn onClick={handleButton}>Delete All Users</DeleteBtn>
    </Wrapper>
  );
};

export default DeleteAllUser;

const Wrapper = styled.div`
  text-align: center;
  margin-top: 20px;
`;

const DeleteBtn = styled.button`
  padding: 10px 20px;
  background-color: red;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  cursor: pointer;
  transition: 0.3s;

  &:hover {
    background-color: darkred;
  }
`;
