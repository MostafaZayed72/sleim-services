import { createCollectionPostHandler } from '../../../utils/crudHandler'
import { servicesCrudConfig } from '../../../utils/resourceConfigs'

export default createCollectionPostHandler(servicesCrudConfig)
