import {useEffect,useState} from 'react';
export function useLoad<T>(loader:()=>Promise<T>,fallback:T){const [value,setValue]=useState<T>(fallback),[loading,setLoading]=useState(true);useEffect(()=>{let alive=true;loader().then(v=>{if(alive)setValue(v)}).finally(()=>{if(alive)setLoading(false)});return()=>{alive=false}},[]);return {value,loading,setValue}}
