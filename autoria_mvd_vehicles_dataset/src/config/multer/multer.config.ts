import { MulterOptions } from '@nestjs/platform-express/multer/interfaces/multer-options.interface';
import { diskStorage } from 'multer';

export const multerOptions: MulterOptions = {
  fileFilter(req, file, callback) {
    const allowedMimeTypes = ['text/csv'];
    allowedMimeTypes.includes(file.mimetype) ? callback(null, true) : callback(null, false);
  },
  storage: diskStorage({
    destination: './upload',
    filename: (req, file, callback) => {
      callback(null, file.originalname);
    },
  }),
};
