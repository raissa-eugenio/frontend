import styles from './signin.module.css'
import { FcGoogle }  from 'react-icons/fc'
import { FaFacebookF } from 'react-icons/fa'

export default function Signin() {
    return (
        <div className={styles.container}>
            <div className={styles.card}>
                <h2> Entre na sua conta e negocie com segurança !</h2>
                <p> Acesse e aproveite uma experiênca segura dentro da MDX</p>
                
                        <div className={styles.socialLogin}>
                            <button className={styles.google}>
                                <FcGoogle size={24}/>
                                </button>
                        
                        <button className={styles.facebook}>
                            <FaFacebookF size={24} color='white'/>
                        </button>
                        </div>

                        <div className={styles.divider}>
                            <span> Ou conect com </span>
                            </div>

                            <label htmlFrom='email'>Email</label>
                            <input type='email' id='email' placeholder='Digite seu email'/>

                            <button className={styles.loginBtn}>Acessar</button>

                            <p className={styles.register}>
                                Não tem uma conta? <a href='#'> Cadastre-se</a>
                            </p>
                    </div>

                    <p className={styles.register}>
                        Ao continuar, você concorda com os <a href='#'>Termos de uso</a> e a <a href='#'>Política de Privacidade</a> Da MDX e seus parceiros, e em receber comunicações da MDX
                    </p>
                </div>
    )
}