import { Link } from 'react-router-dom';
import { useRecordContext, useResourceContext } from 'react-admin';

interface LinkTextFieldProps {
    source: string;
    label?: string;
    url?: string;
    customText?: string;
    onClick?: () => void;
}

const LinkTextField: React.FC<LinkTextFieldProps> = ({ source, label, url, customText, onClick }) => {
    const record = useRecordContext();
    const resource = useResourceContext();

    if (!record) return null;

    const linkUrl = onClick ? '#' : (url || `/${resource}/${record.id}`);
    const text = customText || record[source]

    return (
        <Link to={linkUrl} onClick={onClick}>
            {text}
        </Link>
    );
};

export default LinkTextField;