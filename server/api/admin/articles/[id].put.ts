import { createItemPutHandler } from '../../../utils/crudHandler'
import { articlesCrudConfig } from '../../../utils/resourceConfigs'

export default createItemPutHandler(articlesCrudConfig)
