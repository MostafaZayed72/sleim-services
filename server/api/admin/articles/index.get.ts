import { createCollectionGetHandler } from '../../../utils/crudHandler'
import { articlesCrudConfig } from '../../../utils/resourceConfigs'

export default createCollectionGetHandler(articlesCrudConfig)
