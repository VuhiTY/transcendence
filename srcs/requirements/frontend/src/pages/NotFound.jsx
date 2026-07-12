import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import '../styles/pages.css'
import "../styles/Dog.css"

function NotFound()
{
	const { t } = useTranslation();

	return (
		<div className="page bg-color">
			<h1>{t('errors.not_found_title')}</h1>
			<img className="dog" src="/dog-sleep.gif" alt="arf arf" title={t('errors.not_found_tooltip')} />
			<p>{t('errors.not_found_message')}</p>
			<Link to="/">{t('errors.back_home')}</Link>
		</div>
	);
}

export default NotFound