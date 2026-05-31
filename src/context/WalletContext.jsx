import { createContext, useState } from "react";

export const WalletContext = createContext();

function WalletProvider({children}) {
    const[account, setAccount] = useState("");
    const connectWallet = async () => {
        try {
            if(!window.ethereum) {
                alert
                ("Please install MetaMask");

                return ;
            }

            const accounts = await window.ethereum.request({

                method:
                    "eth_requestAccounts",
            });

            setAccount(accounts[0]);
        } catch (error) {
            console.log(error);
        }
    };

    return (
        <WalletContext.Provider
           value={{
            account,
            connectWallet
           }}
           >
            {children}
           </WalletContext.Provider>
    );
}

export default WalletProvider;
