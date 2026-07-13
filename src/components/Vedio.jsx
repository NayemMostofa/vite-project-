import React from 'react'
import Box from '@mui/material/Box'
import Modal from '@mui/material/Modal'
import videoSrc from '../assets/vedio.mp4'

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: { xs: '90vw', sm: 640, md: 800 },
  maxWidth: '95vw',
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 2,
  borderRadius: 2,
}

const Vedio = () => {
  const [open, setOpen] = React.useState(false)
  const handleOpen = () => setOpen(true)
  const handleClose = () => setOpen(false)

  return (
    <section className='bg-[url("/src/assets/Container.png")] bg-center bg-cover bg-no-repeat w-full h-[822.58px] flex items-center justify-center'>
      <button type='button' onClick={handleOpen} className='h-24 w-24 bg-primary rounded-full flex items-center justify-center cursor-pointer transition-transform duration-300 hover:scale-110 hover:bg-[#5A3ACF]' aria-label='Open video modal' > <span className='text-4xl text-white leading-none'>▶</span> </button>

      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby='modal-modal-title'
        aria-describedby='modal-modal-description'
      >
        <Box sx={style}>
          <video controls autoPlay muted loop src={videoSrc} className='w-full h-auto rounded-lg' />
        </Box>
      </Modal>
    </section>
  )
}

export default Vedio
