const asyncHandler = (requestHandler) => {
    return (req, res, next) => {
        Promise.resolve(requestHandler(req, res, next)).catch((err) =>
            next(err)
        );
    };
};

export { asyncHandler };

/*
// higher order function : function that returns a function and accepts a function as parameter

const asyncHandler = () => {}
const asyncHandler = (func) => () => {}
const asyncHandler = (func) => { () => {} }
*/
// using try and catch block
// const asyncHandler  = (fn) => async (req ,res ,next) => {
//     try{
//         await fn(req , res , next)
//     }catch(error){
//         res.status(error.code || 500).json({
//             message:error.message,
//             success:false,
//         })
//     }
// }
