import React from 'react';
import { useNavigate } from 'react-router-dom';
import type { NavigateFunction } from 'react-router-dom';
import styles from './Button.module.css'; [cite_start]// [cite: 1] Import CSS Module

interface ButtonProps {
      style?: React.CSSProperties; // Vẫn giữ để override nếu cần thiết
      onClick?: () => void;
      children?: React.ReactNode;
      redirectTo?: (navigate: NavigateFunction) => void;
}

const Button: React.FC<ButtonProps> = ({
      style = {}, 
      children,
      onClick,
      redirectTo
}) => {
      const navigate = useNavigate();

      const handleClick = () => {
            onClick && onClick();
            if (redirectTo)
                  redirectTo(navigate);
      };

      return (
            <button 
              [cite_start]className={styles.button} /* [cite: 1] Sử dụng class từ module */
              [cite_start]style={style} /* [cite: 1] Vẫn cho phép ghi đè style inline nếu thực sự cần */
              onClick={handleClick}
            >
                  {children}
            </button>
      );
};

export default Button;