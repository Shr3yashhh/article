for mac os
echo "alias dphp='docker compose exec php'" >> ~/.zshrc && echo "alias dartisan='docker compose exec php php artisan'" >> ~/.zshrc && echo "alias dcomposer='docker compose exec php composer'" >> ~/.zshrc && echo "alias dphpbash='docker compose exec php bash'" >> ~/.zshrc && source ~/.zshrc

for bash 
echo "alias dphp='docker compose exec php'" >> ~/.bashrc && echo "alias dartisan='docker compose exec php php artisan'" >> ~/.bashrc && echo "alias dcomposer='docker compose exec php composer'" >> ~/.bashrc && echo "alias dphpbash='docker compose exec php bash'" >> ~/.bashrc && source ~/.bashrc