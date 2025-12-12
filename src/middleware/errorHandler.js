const errorHandler = (err, req, res, next) => {
    console.error('❌ Error:', err.message);
  
    let statusCode = 500;
    let message = 'Error interno del servidor';
  
    // Error de validación de Mongoose
    if (err.name === 'ValidationError') {
      statusCode = 400;
      message = Object.values(err.errors).map(e => e.message).join(', ');
    }
  
    // Error de ObjectId inválido
    if (err.name === 'CastError') {
      statusCode = 400;
      message = 'ID inválido';
    }
  
    res.status(statusCode).json({
      success: false,
      message,
      ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
    });
  };
  
  module.exports = errorHandler;
  