import { createItemDeleteHandler } from '../../../utils/crudHandler'
import { articlesCrudConfig } from '../../../utils/resourceConfigs'

export default createItemDeleteHandler(articlesCrudConfig)
