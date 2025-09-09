import * as React from 'react';
import Box from '@mui/material/Box';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import Dialog from '@mui/material/Dialog';
// import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
// import DialogTitle from '@mui/material/DialogTitle';

import DoneRoundedIcon from '@mui/icons-material/DoneRounded';
import CheckRoundedIcon from '@mui/icons-material/CheckRounded';
import PendingRoundedIcon from '@mui/icons-material/PendingRounded';

export default function Steper({
    order_data,open_state,set_open_state
}) {
  const steps = order_data || [
  {
    text: `【深圳市】 您的快递已由【罗列，18823321602】送达，签收人在【深圳龙岗沙湾兴华路32号店】取件。物流问题无需找商家或平台，请联系业务员为您解决，或联系代理点：15923110201，投诉电话：13826552782。感谢使用中通快递，期待再次为您服务！`,
  },];
  const [activeStep, setActiveStep] = React.useState(0);
/*   const [open,set_open] = React.useState(open_state) */
  function CustomStepIcon(props){
    const { active, completed, icon } = props;
    console.log(active);
        if (completed) {
            return <DoneRoundedIcon sx={{fontSize:16}} />; // 已完成的图标
        } else if (active) {
            return <PendingRoundedIcon sx={{  color: 'primary.main', fontWeight: 'bold' }}/>
            return <Box >{icon}</Box>; // 当前步骤的图标
        }
        return <CheckRoundedIcon  sx={{fontSize:16}} />; // 未完成的图标
    }
  return (
    <Dialog 
   
    open={open_state} onClose={()=>{set_open_state(false)}}>
        <DialogContent
        sx={{margin:'15px 2px'}}
        >
                <Box sx={{ maxWidth: 400 }}>
                <Stepper activeStep={activeStep}   orientation="vertical" >
                    {steps.map((step, index) => (
                    <Step key={step.label+index}  >
                        <StepLabel
                        StepIconComponent={CustomStepIcon}
                        sx={{alignItems:'flex-start'}}
                        // StepIconComponent={}
                        /* optional={
                            index === steps.length - 1 ? (
                            <Typography variant="caption">Last step</Typography>
                            ) : null 
                        } */
                        >
                        {step.text }
                        </StepLabel>
                   {/*      <StepContent>
                        {step.description}
                        </StepContent> */}
                    </Step>
                    ))}
                </Stepper>
            {/*     {activeStep === steps.length && (
                    <Paper square elevation={0} sx={{ p: 3 }}>
                    <Typography>All steps completed - you&apos;re finished</Typography>
                    <Button onClick={handleReset} sx={{ mt: 1, mr: 1 }}>
                        Reset
                    </Button>
                    </Paper>
                )} */}
                </Box>



        </DialogContent>
    </Dialog>

  );
}
