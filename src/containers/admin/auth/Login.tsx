// src/pages/Login.tsx

import { useNavigate } from 'react-router-dom';
import { appRoutesObj } from 'src/app.paths';
import LoginForm from 'src/components/admin/login/login-form';
import { UserLoginType } from 'src/core/types/user.type';
import { postLoginService } from 'src/services/http-service';


export default function Login() {
  const navigate = useNavigate();

  const handleSubmit = async (data: UserLoginType) => {
    try {
      await postLoginService(data);
      navigate(appRoutesObj.getHomePath());
     
    } catch (error) {
      window.localStorage
    }
  };

  return (
    <>
      <LoginForm onSubmit={handleSubmit} />
    </>
  );
}
