import { createCollectionGetHandler } from '../../../utils/crudHandler'
import { servicesCrudConfig } from '../../../utils/resourceConfigs'

export default createCollectionGetHandler(servicesCrudConfig)
