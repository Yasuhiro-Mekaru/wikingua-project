import * as React from 'react';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';



function ConfirmDialog(props) {
  console.log('ConfirmDialog.jsx ConfirmDialog() is called...');
  console.log('ConfirmDialog.jsx ConfirmDialog() props: ', props);
  // const [open, setOpen] = React.useState(false);

  // const handleClickOpen = () => {
  //   setOpen(true);
  // };

  // const handleClose = () => {
  //   setOpen(false);
  // };

  return (
    <Dialog
      open={props.props.open}
      onClose={props.props.handleDialogClose}
      aria-labelledby="alert-dialog-title"
      aria-describedby="alert-dialog-description"
    >
      <DialogTitle id="alert-dialog-title">
        {" Completed ?"}
      </DialogTitle>
      <DialogContent>
        <DialogContentText id="alert-dialog-description">
          You look like you have completed memorizing this word!! 
          Do you want to remove it from your memo?
        </DialogContentText>
      </DialogContent>
      <DialogActions>
        <Button onClick={ props.props.handleDialogClose }> No, I will try more! </Button>
        <Button onClick={ props.props.handleDialogClose } autoFocus>
          OK, I have memorized!
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default ConfirmDialog;
