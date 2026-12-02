import { site } from '../../content/site'
import { assetUrl } from '../../utils/assetUrl'
import styles from './Logo.module.css'

/**
 * Brand lock-up. `variant="inverse"` uses the white version for dark backgrounds (footer).
 */
export default function Logo({ variant = 'default' }) {
  const logo = variant === 'inverse' ? site.brand.footerLogo : site.brand.headerLogo

  return (
    <img
      className={`${styles.logo} ${variant === 'inverse' ? styles.inverse : ''}`}
      src={assetUrl(logo.src)}
      alt={site.brand.logoAlt}
      width={logo.width}
      height={logo.height}
    />
  )
}
