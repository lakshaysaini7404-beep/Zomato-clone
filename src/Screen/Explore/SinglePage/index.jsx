import { useNavigate, useParams } from "react-router-dom";

export function SinglePage() {
  const params = useParams();
  const navigate = useNavigate();

  console.log(params);

  return (
    <>
      <button
        onClick={() => {
          navigate({
           pathname: "/contact",
           search:"query=abc"},{
           state:{
            name:"abcde",
            age:"21"
           }
        });
        }}
      >
        Change Page
      </button>
    </>
  );
}