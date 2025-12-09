import PoemContent from './PoemContent';
import { imageMapping } from '../../utils/functions/appFunctions';

export default {
  id: 'Poem',
  name: 'Poem',
  icon: imageMapping('Poema 0'),
  component: PoemContent,
  category: 'documents',
  canOpenMultiple: true,
  defaultSize: { width: 600, height: 400 }
};

export { PoemContent };

