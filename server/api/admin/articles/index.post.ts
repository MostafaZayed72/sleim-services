import { createCollectionPostHandler } from '../../../utils/crudHandler'
import { articlesCrudConfig } from '../../../utils/resourceConfigs'

export default createCollectionPostHandler(articlesCrudConfig)
