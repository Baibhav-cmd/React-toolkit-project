import React from "react";
import { useDispatch, useSelector } from "react-redux";
import styled from "styled-components";
import { removeSingleUser } from "../store/slices/userSlices";
const DisplayUsers = () => {
  const dispatch = useDispatch();
  const data = useSelector((state) => state.user);

  console.log(data);
  const handleRemoveBtn=(index)=>{
    dispatch(removeSingleUser(index));
  }

  return (
    <Wrapper>
      <h2>User List</h2>

      {data.map((user,index) => (
        <Card key={index}>
          <div>
            <Name>{user}</Name>
          </div>

          <RemoveBtn
            onClick={() => {
              handleRemoveBtn(index)
            }}
          >
            Remove
          </RemoveBtn>
        </Card>
      ))}
    </Wrapper>
  );
};

export default DisplayUsers;

const Wrapper = styled.div`
  width: 500px;
  margin: auto;
  margin-top: 40px;
`;

const Card = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px;
  margin: 10px 0;
  background: #f3f3f3;
  border-radius: 10px;
`;

const Name = styled.h4`
  margin: 0;
`;

const Email = styled.p`
  margin: 0;
  font-size: 14px;
`;

const RemoveBtn = styled.button`
  padding: 8px 15px;
  background: red;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;

  &:hover {
    background: darkred;
  }
`;
