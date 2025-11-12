import { useEffect, useState } from "react";
import { dataProvider } from "@/dataProvider";
import { SelectInput, SelectInputProps } from "react-admin";

type MeasurementTypesSelectorProps = {
  label?: string;
  placeholder?: string;
  source: string;     
};

// const cacheFetch = () => {
//   let cache: any = []
//   return () => {
//     if (cache.length) return Promise.resolve(cache)
//     dataProvider.getOneForSpecial('workout_items/measurement_types').then((res: any) => {
//       cache = res.data;
//       return cache;
//     })
//   }

  
// }

let cache: any[] = [];

export function useMeasurementTypes() {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(!cache.length);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    let isMounted = true;
    
    if (cache.length) {
      setData(cache);
      setLoading(false);
    } else {
      setLoading(true);
      dataProvider
        .getOneForSpecial("workout_items/measurement_types")
        .then((res: any) => {
          if (isMounted) {
            cache = res.data;
            setData(res.data);
            setLoading(false);
          }
        })
        .catch((err: any) => {
          if (isMounted) {
            setError(err);
            setLoading(false);
          }
        });
    }

    return () => {
      isMounted = false;
    };
  }, []);

  return { data, loading, error };
}

export const MeasurementTypesSelector = ({ label, source, ...rest }: MeasurementTypesSelectorProps & SelectInputProps) => { 
  const { data, loading } = useMeasurementTypes();

  return (
    <SelectInput label={label} source={source} choices={data} isLoading={loading} {...rest} onChange={(e) => {
      rest.onChange?.(data.find(it => it.name === e?.target?.value))
    }}  />
  );
};
