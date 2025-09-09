import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import compression from 'vite-plugin-compression';
// import {visualizer} from 'rollup-plugin-visualizer';
export default defineConfig({
  // base:"/con_sole/",
  plugins: [react(),
    // visualizer({
    //   open:true,
    //   filename:'dist/stats.html'
    // }),
    compression({
    algorithm:'gzip',
    ext:'.gz',
    threshold:10240,
    deleteOriginFile: false,
  })],

  build: {reportCompressedSize:true, rollupOptions:{output:{manualChunks(id){
  //    if (id.includes("@mui/material")) {
  //   return 'vendor-@mui/material';
  // };
  //  if (id.includes("@mui/icons-material")) {
  //   return 'vendor-@mui/icons-material';
  // };


  if(id.includes("react-dom")){
    return `react-dom`;
  }
  if(/@mui-material/.test(id)){
    
    // return 'vendor-@mui-material';
  }


  if(/@mui\/[^\/]+/.test(id)){
    console.log(id);
    // console.log(id)
    return `vendor-@mui` /*  -${id.match(/@mui\/([^\/]+)/)[1]} */
  }
 
  return undefined;
  }}}}
})
