import styled from "@emotion/styled"
import { Button, Grid, Link, TextField, useTheme, CircularProgress, Box } from "@mui/material";
import { Form, useLogin, TextInput } from "react-admin";
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { useState, useEffect } from "react";

const LoginPageContainer = styled.div<{
  color: string;
}>`
  position: absolute;
  width: 100%;
  height: 100%;
  background-color: #EEEEF0;
  display: flex;
  align-items: center;
  justify-content: center;

  > .loading-container {
    text-align: center;
    background: #fff;
    padding: 40px;
    border-radius: 16px;
    border: 1px solid ${props => props.color};
    
    > .loading-title {
      font-size: 24px;
      color: ${props => props.color};
      margin-bottom: 20px;
      font-weight: 600;
    }
    
    > .loading-subtitle {
      font-size: 16px;
      color: #666;
      margin-bottom: 30px;
    }
  }
`;

export const LoginPage = () => {
  const theme = useTheme();
  const [isRedirecting, setIsRedirecting] = useState(false);
  const login = useLogin();

  useEffect(() => {
    // Check if we're already redirecting or if there's ongoing auth
    if (!isRedirecting) {
      setIsRedirecting(true);
      
      // Small delay to show the loading screen
      setTimeout(() => {
        login({}).catch((error: any) => {
          console.error('Login failed:', error);
          setIsRedirecting(false); // Allow retry on error
        });
      }, 500);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Run only once on mount

  return (
    <LoginPageContainer color={theme.palette.primary.main}>
      <div className="loading-container">
        <div className="loading-title">Redirecting to Login...</div>
        <div className="loading-subtitle">Please wait while we redirect you to the secure login page</div>
        <CircularProgress size={40} />
      </div>
    </LoginPageContainer>
  );
};