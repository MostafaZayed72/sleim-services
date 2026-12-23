import { createItemPutHandler } from '../../../utils/crudHandler'
import { servicesCrudConfig } from '../../../utils/resourceConfigs'

export default createItemPutHandler(servicesCrudConfig)
