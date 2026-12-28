import { Button, Dialog, DialogBackdrop, DialogPanel, DialogTitle } from '@headlessui/react'
import { Divider } from '@mui/material';
import { useState } from 'react'
import { BiCross, BiCrosshair, BiRupee, BiWindowClose } from 'react-icons/bi';
import { FaShoppingCart } from 'react-icons/fa';
import { MdClose, MdDone } from 'react-icons/md';
import { TbClockEdit } from 'react-icons/tb';

function ProductViewModal({open, setOpen,product, isAvailable}) {
  
    const {id: productId, productName, productDescription,productImage,
        productQuantity, productPrice, productDiscount, productSpecialPrice} = product;
    const handleClickOpen = () => {
        setOpen(true);
    }

  return (
    <>
      <Dialog open={open} as="div" className="relative z-10 focus:outline-none" onClose={() => setOpen(false)}>
        <DialogBackdrop className="fixed inset-0 bg-gray-400/75 transition-opacity" />
        <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4">
            <DialogPanel
              transition
              className="p-4 relative transform overflow-hidden rounded-lg bg-white shadow-xl transition-all md:max-w-155 md:min-w-155 w-full"
            >

              {productImage && (
                
                 <div className='flex justify-center aspect-3/2'>
                   <img src={productImage} alt={productName} 
                   className="" />

                 </div> 
              )} 

              <div className='px-6 pt-10 pb-2 '>
                <DialogTitle as="h1" className="lg:text-3xl sm:text-xl md:text-2xl font-semibold leading-6 mb-4" >
                  {productName}
                </DialogTitle>
                
                <div className='flex justify-between'>
                  <div>
                      {productSpecialPrice ? (
                          <div className="flex">
                              
                              <span className=" inline-flex text-gray-600 line-through">
                                    <BiRupee className="text-sm mr-0.5"/>
                                    {Number(productPrice).toFixed(2)}
                              </span>
                              <span className="inline-flex text-xl font-bold text-slate-600 ">
                                  <BiRupee className="text-2xl mr-1"/>
                                  {Number(productSpecialPrice).toFixed(2)}
                              </span>
                          </div>
                      ) : (
                          <div className="flex flex-col">
                              <span className="inline-flex text-gray-600">
                                  <BiRupee/> {productPrice}</span>
                              <span className="inline-flex text-xl font-bold text-slate-600 ">
                                  <BiRupee/> {Number(productPrice).toFixed(2)}
                              </span>
                          </div>
                      )}
                  </div>
                  
                  {isAvailable ? 
                   <div className='flex text-teal-500 bg-teal-200 font-bold p-2 border rounded-lg'>
                     <span className='lg:text-2xl sm:text-lg md:text-xl  text-teal-500 bg-teal-200 font-medium'>In Stock</span>
                     <MdDone/>
                   </div>
                    : 
                    <div className='flex text-rose-500 bg-rose-200 font-bold p-2 border rounded-lg'>
                      <span className='lg:text-2xl sm:text-lg md:text-xl text-rose-500 bg-rose-200 font-medium'>Out of Stock</span>
                      <MdClose/>
                    </div>
                  }

                </div>

                <Divider></Divider>

                <p className="mt-2 lg:text-3xl sm:text-xl md:text-2xl font-light leading-6 mb-4">
                  {productDescription}
                </p>
              </div>


              <div className="mt-4">
                <Button
                  className="inline-flex items-center gap-2 rounded-md bg-gray-700 px-3 py-1.5 text-sm/6 font-semibold text-white shadow-inner shadow-white/10 focus:not-data-focus:outline-none data-focus:outline data-focus:outline-white data-hover:bg-gray-600 data-open:bg-gray-700"
                  onClick={()=>setOpen(false)}
                >
                  Got it, thanks!
                </Button>
              </div>
            </DialogPanel>
          </div>
        </div>
      </Dialog>
    </>
  )
}
export default ProductViewModal;