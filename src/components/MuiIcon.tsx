import React, { Suspense } from 'react';

// NOT WORK!
const loadIcon = (iconName: string) => {
  return React.lazy(() => import(`@mui/icons-material/${iconName}`));
};

const Icon = ({ name, ...props }: { name: string }) => {
  const IconComponent = loadIcon(name);

  return (
    <Suspense fallback={<div>Loading...</div>}>
      {IconComponent ? <IconComponent {...props} /> : null}
    </Suspense>
  );
};

export default Icon;