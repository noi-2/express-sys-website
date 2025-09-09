import * as React from 'react';
import { DataGrid } from '@mui/x-data-grid';
import Paper from '@mui/material/Paper';
import Box from '@mui/material/Box';
/* import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button'; */
import Steper from './components/Steper.jsx';
import MoreVertRoundedIcon from '@mui/icons-material/MoreVertRounded';
import IconButton from '@mui/material/IconButton';
export default function DataTable() {

const [dialog_order_data,set_dialog_order_data] = React.useState([]);
const [dialog_open,set_dialog_open] = React.useState(false);
const [rows,set_rows] = React.useState([
]);



const columns = [
  {field:'order_num',headerName:'序号',width:10,align:'center'},
  { field: 'order_company', headerName: '快递公司', width: 160,headerAlign:'center',
    renderCell(params){
      const cell_data = params.row.order_company;
      console.log(params)
      return (
      <Box sx={{display:'flex',alignItems:'center'}}>
        <img src={cell_data['data']['officalService']['logo']} style={{width:'20px',marginLeft:5}}/>
        <span style={{marginLeft:10}}>{cell_data['data']['officalService']['comName']}</span>
      </Box>
      )
    }
   },
  { field: 'order_id', headerName: '快递单号', width: 150,headerAlign:'center' },
  { field: 'order_state', headerName: '配送动态', width: 75,headerAlign:'center',align:'center' },

  { field: 'order_info', headerName: '物流信息',headerAlign:'center', flex:1,renderCell(params){
    const cell_data = params.row.order_info[0];

    return <Box> 
      <Box sx={{width:'100%',display:'flex',alignItems:'center'
        }} >
        <IconButton 
        sx={{}}
        onClick={()=>{
          console.log(params.row.order_info.map(v=>({text:new Date(v['time'] * 1000).toLocaleString('zh-cn',{timeZone:'asia/shanghai'}) +  ' | ' + v['desc']})))
          set_dialog_order_data( params.row.order_info.map(v=>({text:new Date(v['time'] * 1000).toLocaleString('zh-cn',{timeZone:'asia/shanghai'}) +  ' | ' + v['desc']})));
          set_dialog_open(true)
        }}
        size='small' 
        >
          <MoreVertRoundedIcon sx={{fontSize:16}} /></IconButton>
       <span style={{
        // width:'100%',
        color:'#000',
        fontWeight:'400',
        fontSize:'14px',overflowX:'hidden',whiteSpace:'nowrap',textOverflow:'ellipsis'
        }}> {`${new Date(cell_data['time'] * 1000).toLocaleString('zh-cn',{timeZone:'asia/shanghai'})}  | `}{cell_data['desc']}</span>
  {/*     <List sx={{height:100,overflow:'auto',pt:0,ml:.3}}>
      {cell_data.map(v=>(<ListItem sx={{pt:0,}}><span style={{width:'100%',overflowX:'hidden',whiteSpace:'nowrap',textOverflow:'ellipsis'}}>{`${new Date(v['time'] * 1000).toLocaleString('zh-cn',{timeZone:'asia/shanghai'})}  | `}{v['desc']}</span></ListItem>))}
      
    </List> */}
    </Box>
    </Box>
  } },
  /* {
    field: 'age',
    headerName: 'Age',
    type: 'number',
    width: 90,
  },
  {
    field: 'fullName',
    headerName: 'Full name',
    description: 'This column has a value getter and is not sortable.',
    sortable: false,
    width: 160,
    valueGetter: (value, row) => `${row.firstName || ''} ${row.lastName || ''}`,
  }, */
];



const paginationModel = { page: 0, pageSize: 5 };
React.useEffect(()=>{
fetch("https://express-order.6i7.de/info-express-list").then(async res=>{
  const res_json = await res.json();
  set_rows(
    
    res_json.map((v,k)=>{
    let order_data = JSON.parse(v['order_data']);
    console.log(order_data)
    return ({
    order_num:`${k+1}.`,
    id:v['order_id'],
    order_state:'已签收',
    order_company:order_data,
    order_id:v['order_id'],
    order_info:(order_data['data']['context'])
    });
    })

)
  // console.log(await res.json())
})
},[])


  return (
    <Box sx={{}} >
      <Steper 
       set_open_state={set_dialog_open}
       order_data={dialog_order_data}
       open_state={dialog_open} />

      {/* <Box sx={{bgcolor:'#fff',pt:1,pb:0,display:'flex',alignItems:'center',justifyContent:'center'}}>
        <TextField id="standard-basic" 
        focused
        label="快递单号" variant="standard" sx={{width:300,mt:1,mb:3,mr:2}} />
        <Button 
        variant='outlined'
        size='small'
        sx={{borderWidth:'2px',fontWeight:'normal'}}

        href="#outlined-buttons">
              添加
        </Button>
      </Box>
       */}
      
      
      
      
      
    <Paper sx={{ width: '100%', }} elevation={0}>
      <DataGrid
        disableRowSelectionOnClick
        headerAlign='center'
        rows={rows}
        columns={columns}
        initialState={{ pagination: { paginationModel } }}
        sx={{border:0,height:'100vh',
           '& .MuiDataGrid-cell:focus': {
              outline: 'none',
            },

          '& .MuiDataGrid-cell:focus-within': {
              outline: 'none',
          }
        }}
        pageSizeOptions={[5, 10]}
         slotProps={{
    pagination: {
      labelRowsPerPage: 'My rows',
    },
  }}
        // checkboxSelection
        /* sx={{
          
          '& .MuiDataGrid-columnHeader':{
          ml:.7
        } }} */
      />
    </Paper>
    </Box>
  );
}