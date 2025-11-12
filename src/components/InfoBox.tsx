import React from "react";
import { Alert } from "@mui/material";

export const InfoBox = ({ children }: { children: React.ReactNode }) => (
  <Alert severity="info">
    {children}
  </Alert>
);