import { Resource } from "react-admin";
import allResources from ".";

const Resources = () => {
  return (
    <>
      {allResources.map((res, index) => {
        if (res.name === 'dashboard') return null
        return <Resource {...res} key={index} options={{ label: res.routeName }}/>
      })}
    </>
  );
}

export default Resources;